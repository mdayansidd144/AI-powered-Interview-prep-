const Session = require('../models/Session');
const Question = require('../models/Question');
// @desc create a new interview session
// @route POST /api/sessions/create
// @access private
exports.createSession = async (req,res) => {
    try{
        const {
              role,
              experience,
              topicsToFocus,
              description,
              questions = []
            } = req.body;
            if (!Array.isArray(questions)) {
                return res.status(400).json({
                  message: "Questions must be an array",
                });
}
        // create a new session
        const userId = req.user._id;
        // assume kr rahe hai ki apke pass middleware setting req.user
        const session = await Session.create({
          user: userId,
            role,
            experience,
            topicsToFocus,
            description,
            questions : []
        });
        const questionDocs = await Promise.all(questions.map(async (q)=>{
            const questionDoc = await Question.create({
                session: session._id,
                question: q.question,
                answer: q.answer,
            });
            return questionDoc._id;;
        }));
           session.questions = questionDocs;
           await session.save();
        res.status(201).json({
            success:true, session});
    } catch(error){
        res.status(500).json({message:'Server error',error:error.message});
    }
};
// @desc get session by id
// @route GET /api/sessions/:id
// @access private
exports.getMySessions = async (req,res) => {
  try{
     const sessions = await Session.find({user: req.user._id}).sort({createdAt:-1}).populate('questions');
       res.status(200).json({success:true,sessions});
    } catch(error){
        console.error("SESSION ERROR:", error);
        res.status(500).json({message:'Server error',error:error.message});
    }
};
// @desc get session by id
// @route GET /api/sessions/:id
// @access private
exports.getSessionById = async (req,res) => {
  try{
    const session = await Session.findById(req.params.id).populate({
      path:'questions',
      options:{sort:{createdAt:-1}},
    }).exec();
    if(!session){
      return res.status(404).json({success:false,message:'Session not found'});
    }
    res.status(200).json({success:true,session});
    } catch(error){
        res.status(500).json({message:'Server error',error:error.message});
    }
};
// @desc delete a session
// @route DELETE /api/sessions/:id
// @access private
exports.deleteSession = async (req,res) => {
  try{
   const session = await Session.findById(req.params.id); 
   if(!session){
     return res.status(404).json({success:false,message:'Session not found'});
   }
    // if(session.user.toString() !== req.user._id)
      if (session.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({message:'Not authorized to delete this session'})
    }
    // first delete questions linked with this session
    await Question.deleteMany({session: session._id});
    // then delete the session
    // res.status(200).json({success:true,message:'Session deleted successfully'});
    await session.deleteOne();
    res.status(200).json({success:true, message:'Session deleted successfully'});
  } catch(error){
    res.status(500).json({message:'Server error',error:error.message});
  }
};
