let students = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

// 1. Hiển thị danh sách
console.log("=== Danh sách sinh viên ===");
students.forEach(s => {
    console.log(`ID: ${s.id} - ${s.name} - Điểm: ${s.score} - ${s.gender}`);
});

// 2. Lọc sinh viên giỏi (>=8)
const excellent = students.filter(s => s.score >= 8);
console.log("\n=== Sinh viên giỏi ===");
console.log(excellent.length > 0 ? excellent : "Không có sinh viên giỏi");

// 3. Kiểm tra sinh viên yếu (<4)
const hasWeak = students.some(s => s.score < 4);
console.log("\n=== Kiểm tra sinh viên yếu ===");
console.log(hasWeak ? "Có sinh viên yếu" : "Không có sinh viên yếu");

// 4. Chuẩn hoá tên
const normalized = students.map(s => ({
    ...s,
    name: s.name.toUpperCase()
}));
console.log("\n=== Tên sinh viên chuẩn hoá ===");
console.log(normalized);

// 5. Tính toán thống kê
const stats = students.reduce((acc, s) => {
    acc.total += s.score;
    acc.max = Math.max(acc.max, s.score);
    acc.min = Math.min(acc.min, s.score);
    return acc;
}, { total: 0, max: -Infinity, min: Infinity });

stats.average = +(stats.total / students.length).toFixed(2);

console.log("\n=== Thống kê điểm ===");
console.log(stats);

// 6. Tìm sinh viên theo ID
function findStudent(id) {
    const student = students.find(s => s.id === id);
    return student || "Không tìm thấy sinh viên";
}
console.log("\n=== Tìm sinh viên ID=3 ===");
console.log(findStudent(3));

// 7. Cập nhật thông tin sinh viên
// Mutation
function updateMutation(id, newName) {
    const st = students.find(s => s.id === id);
    if (st) st.name = newName;
}
updateMutation(2, "Trần Thị B (Updated)");

console.log("\n=== Sau mutation update ===");
console.log(students);

// Immutable
students = students.map(s =>
    s.id === 4 ? { ...s, name: "Phạm Thị D (New)" } : s
);

console.log("\n=== Sau immutable update ===");
console.log(students);

// 8. Xoá sinh viên theo ID
function deleteStudent(id) {
    const exists = students.some(s => s.id === id);
    if (!exists) {
        console.log("Không tìm thấy sinh viên để xoá");
        return students;
    }
    return students.filter(s => s.id !== id);
}

students = deleteStudent(5);
console.log("\n=== Sau khi xoá ID=5 ===");
console.log(students);
