let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];


// Câu 1: Viết hàm -> filterExcellentStudents()
// Input: danh sách sinh viên ban đầu (có rồi) 
// -> tham số của hàm filterExcellentStudents(): originalStudents

// Process:
// - Bước 1: Khởi tạo 1 mảng kết quả = rỗng -> filterdStudents = []
// - Bước 2: Duyệt qua mảng các sinh viên ban đầu -> for
// - Bước 3: Khi duyệt qua từng đối tượng sinh viên:
//   + Bước 3.1: Kiểm tra điều kiện điểm của đối tượng sinh viên >= 8.0 => thêm vào mảng kết quả 
//               -> if (originalStudents[i].score >= 8.0) => filterdStudents.push(originalStudents[i])
//   + Bước 3.2: Ngược lại, điểm sinh viên < 8.0 -> bỏ qua
// - Bước 4: Kết thúc vòng lặp

// Output: danh sách sinh viên sau khi lọc -> mảng kết quả: filteredStudents -> return filteredStudents

// Cách 1:
function filterExcellentStudents(originalStudents){
    let filterdStudents=[];
    for (let i = 0; i < originalStudents.length; i++) {
        if (originalStudents[i].score >= 8.0){
            filterdStudents.push(originalStudents[i]);
        }
    }
    return filterdStudents;
}

let result = filterExcellentStudents(students);
console.log(result);

// Cách 2:
const excellentStudents = students.filter(student => student.score >= 8);
console.log("\n=== Sinh viên giỏi ===");
console.log(excellentStudents.length > 0 ? excellentStudents : "Không có sinh viên giỏi");