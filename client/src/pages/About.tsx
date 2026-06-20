import { SectionHeading } from "@/components/SectionHeading";

export default function About() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Us" subtitle="Government Polytechnic Kinnaur" />
        
        <div className="prose prose-lg mx-auto text-slate-600">
          <p className="lead text-xl text-center mb-12">
            Government Polytechnic Kinnaur is a premier technical institution in Himachal Pradesh, 
            committed to delivering excellence in engineering education.
          </p>

          <div className="my-12 p-8 bg-slate-50 rounded-2xl border-l-4 border-primary">
            <h3 className="text-primary font-heading mt-0">Camp Location</h3>
            <p>
              Currently, the institute is functioning from a camp at <strong>Government Polytechnic Rohru</strong>, 
              District Shimla. Despite the temporary location, we ensure that our students receive full access 
              to workshops, laboratories, and library facilities essential for their academic growth.
            </p>
          </div>

          <h3 className="font-heading text-slate-800">Our History</h3>
          <p>
            Established with the aim of bringing technical education to the tribal and remote district of Kinnaur, 
            the institute has been instrumental in shaping the careers of hundreds of students. We operate under 
            the Department of Technical Education, Vocational & Industrial Training, Himachal Pradesh.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="bg-primary/5 p-8 rounded-xl">
               <h3 className="font-heading text-primary mt-0">Our Mission</h3>
               <ul className="list-disc pl-4 space-y-2">
                 <li>To provide high-quality technical education.</li>
                 <li>To develop skilled manpower for industry needs.</li>
                 <li>To foster innovation and ethical values among students.</li>
                 <li>To uplift the socio-economic status of the region through education.</li>
               </ul>
            </div>
            <div className="bg-accent/10 p-8 rounded-xl">
               <h3 className="font-heading text-slate-900 mt-0">Our Vision</h3>
               <p>
                 To be a center of excellence in technical education, producing competent professionals 
                 capable of contributing to sustainable development and nation-building.
               </p>
            </div>
          </div>

          <h3 className="font-heading text-slate-800">Affiliation & Approval</h3>
          <p>
            The institute is approved by the <strong>All India Council for Technical Education (AICTE)</strong>, New Delhi, 
            and affiliated with the <strong>Himachal Pradesh Takniki Shiksha Board</strong>, Dharamshala.
          </p>
        </div>
      </div>
    </div>
  );
}
