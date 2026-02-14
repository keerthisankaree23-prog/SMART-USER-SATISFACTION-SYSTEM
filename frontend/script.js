function loginUser() {
    var username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter username");
        return;
    }

    if (username.toLowerCase() === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "feedback.html";
    }
}

function submitFeedback() {
    var feedback = document.getElementById("feedbackText").value.trim();
    var rating = document.getElementById("rating").value;

    if (feedback === "" || rating === "") {
        alert("Please fill all fields");
        return;
    }

    var feedbacks = JSON.parse(localStorage.getItem("feedbacks"));

    if (!feedbacks) {
        feedbacks = [];
    }

    feedbacks.push({
        text: feedback,
        rating: Number(rating)
    });

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    alert("Feedback submitted successfully!");

    window.location.href = "admin.html";
}

function loadDashboard() {
    var feedbacks = JSON.parse(localStorage.getItem("feedbacks"));

    if (!feedbacks) {
        feedbacks = [];
    }

    var total = feedbacks.length;
    var sum = 0;

    var list = document.getElementById("feedbackList");
    list.innerHTML = "";

    for (var i = 0; i < total; i++) {
        sum += feedbacks[i].rating;

        var li = document.createElement("li");
        li.textContent = feedbacks[i].text + 
                         " (Rating: " + feedbacks[i].rating + ")";
        list.appendChild(li);
    }

    var average = total > 0 ? (sum / total).toFixed(2) : 0;

    document.getElementById("totalFeedback").textContent = total;
    document.getElementById("avgScore").textContent = average;
}
