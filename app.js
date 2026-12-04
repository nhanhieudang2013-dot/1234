// ==========================================
// ENGLISH CHALLENGE — app.js
// Tác giả: Đỗ Ngọc Nhân Hiếu
// ==========================================

// ============ DỮ LIỆU QUIZ ============
const quizData = {
    1: [
        { q: "She ______ to school every day.", opts: ["go", "goes", "going", "went"], answer: 1, explain: "Chủ ngữ ngôi thứ ba số ít (she) + động từ có s/es → goes. Thì Hiện tại đơn." },
        { q: "They ______ TV now.", opts: ["watch", "watches", "are watching", "is watching"], answer: 2, explain: "Có 'now' → Hiện tại tiếp diễn: S + am/is/are + V-ing." },
        { q: "We ______ to Hanoi last summer.", opts: ["go", "went", "goes", "going"], answer: 1, explain: "Có 'last summer' → Quá khứ đơn: động từ chia ở cột V2." },
        { q: "______ you speak English?", opts: ["Do", "Does", "Are", "Is"], answer: 0, explain: "Câu hỏi Hiện tại đơn với động từ thường: Do/Does + S + V? Chủ ngữ you → Do." },
        { q: "There ______ a book on the table.", opts: ["is", "are", "am", "were"], answer: 0, explain: "Danh từ đếm được số ít (a book) → dùng is." },
        { q: "He ______ his homework yet.", opts: ["doesn't finish", "didn't finish", "hasn't finished", "isn't finishing"], answer: 2, explain: "Có 'yet' → Hiện tại hoàn thành, dạng phủ định." },
        { q: "I will call you when I ______ home.", opts: ["get", "will get", "got", "am getting"], answer: 0, explain: "Mệnh đề thời gian, dùng Hiện tại đơn cho tương lai." },
        { q: "This book is ______ than that one.", opts: ["interesting", "more interesting", "most interesting", "interest"], answer: 1, explain: "So sánh hơn với tính từ dài: more + tính từ." },
        { q: "The car ______ I bought is new.", opts: ["who", "whom", "which", "whose"], answer: 2, explain: "Đại từ quan hệ chỉ vật → which." },
        { q: "They have lived here ______ 2010.", opts: ["for", "since", "in", "from"], answer: 1, explain: "since + mốc thời gian; for + khoảng thời gian." }
    ],
    2: [
        { q: "If it ______, we will stay at home.", opts: ["rain", "rains", "rained", "will rain"], answer: 1, explain: "Câu điều kiện loại 1: If + S + V(s/es), S + will + V." },
        { q: "The letter ______ by him yesterday.", opts: ["was written", "wrote", "is written", "were written"], answer: 0, explain: "Thì Quá khứ đơn bị động: was/were + V3/ed. Chủ ngữ số ít → was." },
        { q: "She said that she ______ come later.", opts: ["will", "would", "is", "was"], answer: 1, explain: "Câu tường thuật, chuyển từ will → would." },
        { q: "______ I borrow your pen?", opts: ["May", "Should", "Must", "Need"], answer: 0, explain: "May dùng để xin phép lịch sự." },
        { q: "He is interested ______ football.", opts: ["in", "on", "at", "with"], answer: 0, explain: "Cụm tính từ + giới từ: interested in." },
        { q: "By the time we arrived, the film ______.", opts: ["started", "has started", "had started", "starts"], answer: 2, explain: "Hành động xảy ra trước một hành động trong quá khứ → Quá khứ hoàn thành." },
        { q: "It's too cold. I wish I ______ warmer clothes.", opts: ["wore", "wear", "am wearing", "have worn"], answer: 0, explain: "Câu ước không có
