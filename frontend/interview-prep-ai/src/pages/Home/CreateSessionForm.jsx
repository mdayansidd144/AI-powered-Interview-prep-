import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import Input from "../../components/Inputs/Input";
import { API_PATHS } from "../../utils/apiPaths";
import SpinnerLoader from "../../components/Loader/SpinnerLoader";
const CreateSessionForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    role: "",
    experience: "",
    topicsToFocus: "",
    description: "",
  });
  const [isloading, setIsLoading] = useState(false);
  const [error,setError]= useState(null);
  const handleChange = (key, value) => {
    setFormData((prevData)=>({
      ...prevData,
      [key]:value,
    }));
  };
const handleCreateSession = async (e) => {
  e.preventDefault();
  const { role, experience, topicsToFocus } = formData;
  if (!role || !experience || !topicsToFocus) {
    setError("Fill all the required fields.");
    return;
  }
  setError("");
  setIsLoading(true);
  try {
    // 🔹 Call AI
    const aiResponse = await axiosInstance.post(
      API_PATHS.AI.GENERATE_QUESTIONS,
      {
        role,
        experience,
        topicsToFocus,
        numberOfQuestions: 10,
      }
    );
    console.log("AI RESPONSE:", aiResponse.data);
    const generatedQuestions = Array.isArray(aiResponse.data)
  ? aiResponse.data
  : aiResponse.data?.data || [];
  console.log("FINAL QUESTIONS:", generatedQuestions);
  if (!generatedQuestions.length) {
  setError("AI failed to generate questions");
  setIsLoading(false);
  return;
}
const sessionRes = await axiosInstance.post(
  API_PATHS.SESSION.CREATE,
  {
    ...formData,
    questions: []
  }
);

const sessionId = sessionRes.data?.session?._id;
await axiosInstance.post(
  API_PATHS.QUESTION.ADD_TO_SESSION,
  {
    sessionId,
    questions: generatedQuestions,
  }
);
    if (sessionRes.data?.session?._id) {
      navigate(`/interview-prep/${sessionRes.data.session._id}`);
    }
  } catch (error) {
    console.log("ERROR:", error);

    if (error.sessionRes?.data?.message) {
      setError(error.sessionRes.data.message);
    } else {
      setError("Something went wrong! Try again later");
    }
  } finally {
    setIsLoading(false);
  }
};
return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white w-[90%] md:w-120 p-6 rounded-xl shadow-md relative">
      <button
  onClick={() => navigate("/dashboard")}
  className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-lg"
>
✕
</button>
      <h2 className="text-lg font-semibold text-gray-900">
        Start a New Interview Journey
      </h2>
      <p className="text-sm text-gray-600 mt-1 mb-5">
        Fill out a few quick details and unlock your personalized set of interview questions!
      </p>
      <form onSubmit={handleCreateSession} className="space-y-4">
        <div>
          <label className="text-sm text-gray-700 font-medium">
            Target Role
          </label>
          <input
            type="text"
            placeholder="(e.g., Frontend Developer, UI/UX Designer)"
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-100 border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-700 font-medium">
            Years of Experience
          </label>
          <input
            type="text"
            placeholder="(e.g., 1 year, 3 years, 5+ years)"
            value={formData.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-100 border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-700 font-medium">
            Topics to Focus On
          </label>
          <input
            type="text"
            placeholder="(React, Node.js, MongoDB...)"
            value={formData.topicsToFocus}
            onChange={(e) => handleChange("topicsToFocus", e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-100 border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        <div>
          <label className="text-sm text-gray-700 font-medium">
            Description
          </label>
          <textarea
            placeholder="(Any specific goals or notes for this session)"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full mt-1 px-3 py-2 bg-gray-100 border border-gray-200 rounded-md text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>
        {error && (
          <p className="text-red-500 text-xs">{error}</p>
        )}
        <button
          type="submit"
          disabled={isloading}
          className="w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-900 transition"
        >
          {isloading &&<SpinnerLoader/>} Create Session
        </button>
      </form>
    </div>
  </div>
);
};

export default CreateSessionForm;
