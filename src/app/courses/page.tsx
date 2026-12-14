import Link from "next/link";
import { courses } from "../data/courses";

export default function Courses() {
  return (
      <div className="min-h-screen py-8">
          <div className="mx-auto max-w-5xl">
    
            <h1 className="mb-8 text-3xl font-bold text-pink-900"> Our Courses </h1> 

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              
            {courses.map((course) => (

            // course card start
            
                 <div key={course.id}

                  className="rounded-lg border bg-pink-900 text-white p-4">

                <h2 className="mb-4 text-xl font-semibold text-white">
                 {course.name}</h2>

                <Link href={`/courses/${course.id}`} className="text-white hover:underline">
                 View Details →
                </Link>
        
          </div>       // course card close

        ))}            
      </div>           

    </div>             

  </div>               
    
  );
}
