const restyleOtter = async() => {
    // Write your code here
    const title = document.querySelector('body').firstElementChild;
    title.classList.add('title');
    const cardContainer = document.querySelector('section');
    cardContainer.id ='cardContainer';
    const profileCard = cardContainer.firstElementChild;
    profileCard.classList.remove('oldProfileCard');
    profileCard.classList.add('profileCard');
    profileCard.removeAttribute('style');
    const picFrame = profileCard.firstElementChild;
    picFrame.classList.add('picFrame');
    const userInfo = picFrame.nextElementSibling;
    userInfo.classList.add('userInfo');
    const btn = document.querySelector('button');
    btn.classList.add('active');

    btn.addEventListener('click', function () {
        btn.classList.toggle('active');
        if (btn.classList.contains('active')) {
            btn.textContent = 'I am Online now, howdy!';
        } else {
            btn.textContent = 'Offline, click to call me!';
        }
    });

}

const restyleOtterSolution = async () => {
    const titleDiv = document.querySelector('body').firstElementChild; // ok
    console.log(titleDiv);
    titleDiv.classList.add('title');  // ok
    const cardContainer = titleDiv.nextElementSibling;  // DIFF
    cardContainer.id = 'cardContainer';  // ok 
    const profileCard = cardContainer.firstElementChild // ok
    profileCard.classList.remove('oldProfileCard'); // ok
    profileCard.classList.add('profileCard'); // ok
    profileCard.style.removeProperty('background-color') // DIFF
    profileCard.style.removeProperty('color') // DIFF
    const picFrame = profileCard.firstElementChild // ok
    picFrame.classList.add('picFrame') // ok
    const userInfo = picFrame.nextElementSibling // ok
    userInfo.classList.add('userInfo') // ok
    const buttonDiv = userInfo.lastElementChild
    const onlineButton = buttonDiv.firstElementChild
    onlineButton.classList.toggle('active')
    onlineButton.textContent = `Online now!`
}

restyleOtter();


