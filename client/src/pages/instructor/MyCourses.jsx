import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { listInstructorCourses } from "../../api/courses";

export default function MyCourses() {
  const { user, role, loading } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      if (!user || role !== "instructor") return;
      try {
        const res = await listInstructorCourses(user.user_id);
        setCourses(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCourses(false);
      }
    };
    fetchCourses();
  }, [user, role]);

  if (loading || loadingCourses)
    return <p className="text-gray-600">Loading your courses...</p>;
  if (!courses.length)
    return <p className="text-gray-600">No courses assigned to you yet.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">📚 My Courses</h1>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Course Code</th>
            <th className="border p-2">Course Name</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Capacity</th>
            <th className="border p-2">Workspace</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.course_id} className="text-center border-t">
              <td className="border p-2">{course.course_code}</td>
              <td className="border p-2">{course.course_name}</td>
              <td className="border p-2">{course.credits}</td>
              <td className="border p-2">{course.capacity}</td>
              <td className="border p-2">
                <button
                  onClick={() =>
                    navigate(`/instructor/courses/${course.course_id}`)
                  }
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                >
                  Go to Workspace
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
