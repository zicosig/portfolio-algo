function openLesson(lessonId) {
    let contents = document.getElementsByClassName("content");

    for (let i = 0; i < contents.length; i++) {
        contents[i].style.display = "none";
    }

    document.getElementById(lessonId).style.display = "block";
}

// Afficher la première leçon automatiquement au chargement
window.onload = function() {
    openLesson('lesson1');
};