let countdownInterval;
let audio;
function calculate(){
	const hours = input.get('hours').gte(0).lt(24).val();
	const minutes = input.get('minutes').gte(0).lt(60).val();
	const seconds = input.get('seconds').gte(0).lt(60).val();
	
	if(!input.valid()) return;

	if(countdownInterval){
		clearInterval(countdownInterval);
	}
	const timerLast = _('timer-last');
	const timer = _('timer');
	const timerDate = _('timer-date');
	const hoursLabel = _('hours-label');

	const now = new Date();

	const targetTime = new Date(now);
	targetTime.setHours(hours, minutes, seconds, 0);

	if (targetTime <= now) {
		targetTime.setDate(targetTime.getDate() + 1);
	}
	
	timerDate.innerText = `${targetTime.getDate().toString().padStart(2, '0')} ${targetTime.toLocaleString('en-US', { month: 'long' })} ${targetTime.getFullYear()}, ${targetTime.toLocaleString('en-US', { weekday: 'short' })}`;

	let formatedHours = hours;
	let hoursLabelValue = 'AM';
	if(hours > 12){
		formatedHours = hours - 12;
	}
	if(hours >= 12){
		hoursLabelValue = 'PM';
	}
	timerLast.innerText = `${formatedHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
	hoursLabel.innerText = hoursLabelValue;
	function updateTimer() {
		const now = new Date();
		const remainingTime = targetTime - now;
		if (remainingTime <= 0) {
			clearInterval(countdownInterval);
			timer.innerText = '00:00:00';
			playSound();
			return;
		}

		const remainingHours = Math.floor(remainingTime / (1000 * 60 * 60));
		const remainingMinutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
		const remainingSeconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

		timer.innerText = `${remainingHours.toString().padStart(2, '0')}:${remainingMinutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
	}

	countdownInterval = setInterval(updateTimer, 1000);

	updateTimer();
}

const playSound = () => {
	stopSound();
	const soundIndex = input.get('sound').index().val();
	audio = new Audio(`/assets/audio/sound-${soundIndex}.mp3`);
	audio.play();
};

const stopSound = () => {
	if (audio) {
		audio.pause();
		audio.currentTime = 0;
	}
};

function setTime(e, hours){
	e.preventDefault();
	_('hours').value = hours.toString().padStart(2, '0');
	_('minutes').value = '00';
	_('seconds').value = '00';
}