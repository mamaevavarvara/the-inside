document.addEventListener("DOMContentLoaded", () => {

    const categories = document.querySelectorAll(".category");
    const interviews = document.querySelectorAll(".interview-card");
    
    function filterInterviews(selected) {
    
    categories.forEach(category => {
    category.classList.remove("active");
    
    if (category.textContent.trim().toLowerCase() === selected) {
    category.classList.add("active");
    }
    });
    
    interviews.forEach(interview => {
    const interviewCategory = interview.dataset.category;
    
    if (selected === "all" || interviewCategory === selected) {
    interview.style.display = "block";
    } else {
    interview.style.display = "none";
    }
    });
    }
    
    const parameters = new URLSearchParams(window.location.search);
    const selectedCategory = (parameters.get("category") || "all").toLowerCase();
    
    const categoryExists = Array.from(categories).some(category =>
    category.textContent.trim().toLowerCase() === selectedCategory
    );
    
    filterInterviews(categoryExists ? selectedCategory : "all");
    
    categories.forEach(category => {
    category.addEventListener("click", event => {
    event.preventDefault();
    
    const selected = category.textContent.trim().toLowerCase();
    
    filterInterviews(selected);
    });
    });
    
    });
    