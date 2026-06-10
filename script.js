let sesameBtn = document.getElementById("sesameBtn");

let welcomePage = document.getElementById("welcomePage");
let cameraPage = document.getElementById("cameraPage");
let prankPage = document.getElementById("prankPage");
let jkPage = document.getElementById("jkPage");

let cameraView = document.getElementById("cameraView");

sesameBtn.addEventListener("click", async function () {

    try {

        let stream = await navigator.mediaDevices.getUserMedia({
            video: true
        });

        cameraView.srcObject = stream;

        welcomePage.style.display = "none";
        cameraPage.style.display = "flex";

        // Camera preview for 2 seconds

        setTimeout(function () {

            cameraPage.style.display = "none";
            prankPage.style.display = "flex";

            document.body.classList.add("flash");

        }, 2000);

        // Prank screen for 5 seconds

        setTimeout(function () {

            document.body.classList.remove("flash");

            prankPage.style.display = "none";
            jkPage.style.display = "flex";

        }, 5000);

    }
    catch (error) {

        alert("Camera permission denied");

        console.log(error);

    }

});