const popup = document.querySelector('.popup');
const popup_display = document.querySelector('.popup-display');
const popup_title = document.querySelector('.popup-title');
const popup_desc = document.querySelector('.popup-desc');
const popup_thumbnail = document.getElementById('popup-thumbnail');
let opened = false;

function openPopup(projectName) {
    popup.classList.add('openPopup');

    if(projectName === 'Fitness2') {
        popup_thumbnail.src = 'images/amazon.webp';
        popup_title.innerText = 'Software Development Intern';
        popup_desc.innerText = 'Created a workflow that automated the process of having the merch items on an artist\'s page match the ones found across their album pages. This workflow started with a SQL query that queried 4 internal Amazon databases, which was then exported to a .csv file. This would be placed into an S3 bucket, creating an event notification on an SQS queue, which would be recognized by EventBridge constructs and finally activate an ECS Fargate task. Also devised a solution for dealing with merch items that no longer appear on an album detail page, updating and removing them from the artist\'s page as well.' 
        popup_display.classList.add('openPopup');
        setTimeout(function() { //you need to have a bit of time in between before setting the boolean to true or else it will simultaneously register as true on the first click and outside popup-display
            opened = true;
        },200)    
    }
    else if(projectName === 'Airplanes') {
        popup_thumbnail.src = 'images/amazon.webp';
        popup_title.innerText = 'Software Development Intern';
        popup_desc.innerText = 'Created an internal tool used by marketers and operators that could validate and render the metadata of up to 100 Amazon Music entities. Integrated internal Amazon services to support creating recommenders using pre-determined query parameters. Implemented recommender maintenance for marketers to update and delete recommenders as they see fit.';
        popup_display.classList.add('openPopup');
        setTimeout(function() {
            opened = true;
        },200)
    }
    else if(projectName === 'Wildfire') {
        popup_thumbnail.src = 'images/Wildfire.png';
        popup_title.innerText = 'U.S. Wildfire Webpage';
        popup_desc.innerText = 'A webpage that aims to analyze the data available from a public U.S. Wildfire Database from 1992 - 2020. This was a team effort that produced a webpage with 5 customizable queries that give the user information about the frequency, locations, responding units of wildfires and more. It is complete with graphs from the library Chart.JS and allows for the user to enter their own variables such as U.S. state, time range and more.';
        popup_display.classList.add('openPopup');
        setTimeout(function() {
            opened = true;
        },200)
    }
}

document.addEventListener('click', function(event) {
    if(opened === true && !popup_display.contains(event.target)) {
        popup_display.classList.add('closePopup');
        setTimeout(function() {
            popup_display.classList.remove('openPopup');
            popup_display.classList.remove('closePopup');
            popup.classList.remove('openPopup');
            opened = false;
        }, 400)
    }
})