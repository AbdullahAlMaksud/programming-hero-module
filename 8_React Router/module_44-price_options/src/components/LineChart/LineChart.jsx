import { LineChart as LChart, Line, XAxis, YAxis } from 'recharts';


const LineChart = () => {

    const studentData = [
        { id: 1, name: "Abdullah Rahman", math_marks: 85, physics_marks: 75, chemistry_marks: 80 },
        { id: 2, name: "Tasnim Ahmed", math_marks: 90, physics_marks: 85, chemistry_marks: 88 },
        { id: 3, name: "Nusrat Jahan", math_marks: 75, physics_marks: 70, chemistry_marks: 72 },
        { id: 4, name: "Farhan Hossain", math_marks: 80, physics_marks: 78, chemistry_marks: 82 },
        { id: 5, name: "Sumaiya Akter", math_marks: 95, physics_marks: 90, chemistry_marks: 92 },
        { id: 6, name: "Imran Khan", math_marks: 70, physics_marks: 65, chemistry_marks: 68 },
        { id: 7, name: "Sabrina Islam", math_marks: 88, physics_marks: 82, chemistry_marks: 85 },
        { id: 8, name: "Nazmul Islam", math_marks: 82, physics_marks: 80, chemistry_marks: 78 },
        { id: 9, name: "Sadia Khan", math_marks: 78, physics_marks: 75, chemistry_marks: 77 },
        { id: 10, name: "Sakib Rahman", math_marks: 92, physics_marks: 88, chemistry_marks: 90 }
      ];


    return (
        <div>
            <LChart width={900} height={400} data={studentData}>
                <XAxis dataKey={"name"}></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math_marks"></Line>
                <Line dataKey="physics_marks" type={'monotoneX'} stroke='green'></Line>
                <Line dataKey="chemistry_marks" type={'monotone'} stroke='red'></Line>
            </LChart>
        </div>
    );
};

export default LineChart;