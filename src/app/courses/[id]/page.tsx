import Link from "next/link";
import { courses } from "../../data/courses";

// Dynamic Course Details Component
export default async function CourseDetails({
  params,
}: {
  params: Promise<{ id: string }>;
  
}) {
  // URL se dynamic id receive karna
  const { id } = await params;

  // Matching course find karna
  const course = courses.find((item) => item.id === id);

  // Agar course nahi mila
  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 px-6 py-10">
        <div className="mx-auto max-w-3xl rounded-lg border bg-white p-8 shadow-sm">
          <h1 className="mb-3 text-2xl font-bold text-red-600">
            Course Not Found!
          </h1>

          <p className="mb-5 text-gray-600">
            Sorry, this course does not exist.
          </p>

          <Link
            href="/courses"
            className="text-blue-600 hover:underline"
          >
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  // Agar course mil gaya
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-3xl rounded-lg border bg-white p-8 shadow-sm">

        <h1 className="mb-4 text-3xl font-bold text-pink-900">
          {course.name}
        </h1>

        <div className="space-y-3 text-gray-700">
          <p>
            <strong>Course ID:</strong> {course.id}
          </p>

          <p>
            <strong>Duration:</strong> {course.duration}
          </p>

          <p>
            <strong>Price:</strong> {course.price}
          </p>
        </div>

        <Link
          href="/courses"
          className="mt-6 inline-block text-pink-900 hover:underline"
        >
          ← Back to Courses
        </Link>

      </div>
    </div>
  );
}