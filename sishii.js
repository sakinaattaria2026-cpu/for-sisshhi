
// FIRST PROMPT
let sishii = prompt("DO YOU LOVE ME?", "NO");

if (sishii && sishii.toLowerCase() === "yes") {

    alert("Thank You SISHII Jeee I love You So Much 🥰😘😘😍");

    showLoveMessage();

}

else if (sishii && sishii.toLowerCase() === "no") {

    alert("No, ohhh! Now I am very sad! 😣😥😭");

    document.body.innerHTML = `
        <div class="no-card">
            <h1>Yrr Sishii esa to na kaho jee 😥</h1>
            <h2>Are You Sure Sishii? 🥺</h2>
            <p>Please think again! ❤️</p>
        </div>
    `;

    setTimeout(() => {

        let again = prompt("Are You Sure Sishii? 🥺");

        if (again && again.toLowerCase() === "yes") {

            showLoveMessage();

        }

        else if (again && again.toLowerCase() === "no") {

            document.body.innerHTML = `
                <div class="no-card">
                    <h1>Sishii Jee ❤️</h1>
                    <h2>Please don't say NO 🥺</h2>
                    <p>You are very special! 💗</p>
                </div>
            `;

        }

        else {
            alert("Please enter Yes or No!");
        }

    }, 1000);

}

else {
    alert("Please enter Yes or No!");
}


// LOVE MESSAGE PAGE
function showLoveMessage() {

    document.body.innerHTML = `
        <div class="love-card">

            <div class="hearts">💗 💕 💖</div>

            <h1>Salam Sishii Jee 😘</h1>

            <h2>You Are Special To Me ❤️</h2>

            <p>
                Aap meri zindagi ki bohat pyari personality hain.
                Aapki smile hamesha aise hi bani rahe.
                Allah aapko hamesha khush rakhe. ❤️
            </p>

            <h2>Lots of Love Sishii! 💕</h2>

            <button onclick="nextMessage()">Continue 💗</button>

        </div>
    `;
}


// SECOND STEP
function nextMessage() {

    let answer = prompt(
        "A special message is waiting for you! Would you like to continue? (Yes/No)"
    );

    if (answer && answer.toLowerCase() === "yes") {

        showCompliment();

    }

    else if (answer && answer.toLowerCase() === "no") {

        alert("No problem! Take your time. ❤️");

    }

    else {

        alert("Please enter Yes or No!");

    }
}


// THIRD STEP - COMPLIMENT PAGE
function showCompliment() {

    document.body.innerHTML = `
        <div class="love-card">

            <h1>A Few Words About You 💖</h1>

            <p>
                You are a wonderful person with a beautiful heart.
                Your kindness, positivity, and sweet personality
                make you truly special.

                You have a unique way of making people smile.
                Your presence brings happiness to the people around you.

                Always keep smiling and never stop being
                the amazing person you are! ❤️
            </p>

            <button onclick="finalPrompt()">Next Surprise ✨</button>

        </div>
    `;
}


// FOURTH STEP - FINAL PROMPT
function finalPrompt() {

    let answer = prompt(
        "Are you ready for the final surprise? (Yes/No)"
    );

    if (answer && answer.toLowerCase() === "yes") {

        showFinalPage();

    }

    else if (answer && answer.toLowerCase() === "no") {

        alert("The final surprise will be waiting for you! 💗");

    }

    else {

        alert("Please enter Yes or No!");

    }
}


// FINAL PAGE - INPUT FIELD
function showFinalPage() {

    document.body.innerHTML = `
        <div class="love-card">

            <h1>One Last Thing 💌</h1>

            <h2>Tell Me Something About Myself!</h2>

            <p>
                What do you think about me?
                Write a few words about me. ❤️
            </p>

            <textarea
                id="aboutMe"
                placeholder="Write something about me..."
            ></textarea>

            <button onclick="submitMessage()">Submit 💗</button>

            <p id="result"></p>

        </div>
    `;
}


// SUBMIT ANSWER
function submitMessage() {

    let message = document.getElementById("aboutMe").value;

    if (message.trim() === "") {

        alert("Please write something first! 🥺");

    }

    else {

        document.getElementById("result").textContent =
            "Thank you for your sweet words! ❤️";

    }
}
