import { departments } from "../data";
import { DepartmentPanel } from "./department-panel";

export function DepartmentsSection() {
  return (
    <section aria-label="Our departments" className="flex flex-col lg:flex-row">
      {departments.map((department) => (
        <DepartmentPanel key={department.id} department={department} />
      ))}
    </section>
  );
}
