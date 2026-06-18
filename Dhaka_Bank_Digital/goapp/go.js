        function toggleMenu() {
            const bottomMenu = document.getElementById("bottomMenu");
            bottomMenu.classList.toggle("show-menu");
        }

        function displaynum() {
            const num = document.getElementById("help-text")
            num.classList.toggle("show-num")
        }

        function num() {
            const num = document.getElementById("num")
            num.classList.toggle("display")
        }

        const plusButtons = document.querySelectorAll(".plus-btn");

        plusButtons.forEach(button => {
            button.addEventListener("click", function () {
                const card = this.closest(".feature-card");

                card.classList.toggle("active");

                if (card.classList.contains("active")) {
                    this.textContent = "×";
                } else {
                    this.textContent = "+";
                }
            });
        });