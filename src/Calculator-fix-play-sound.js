import {memo, useCallback, useEffect, useState} from 'react';
import clickSound from './ClickSound.m4a';

const Calculator = memo(function Calculator({workouts, allowSound}) {
    const [number, setNumber] = useState(workouts.at(0).numExercises);
    const [sets, setSets] = useState(3);
    const [speed, setSpeed] = useState(90);
    const [durationBreak, setDurationBreak] = useState(5);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        // we could repeat this expression on every single onchange handler but that would make the code less readable
        //the downside of doing this on a useeffect howeever, is that theres always two renders, one render to change
        //the state, for example sets, and then another render caused by changing another state the duration
        //on a handler, since react bundles state changes both states would be updated at the same rander
        //and only one render would be needed
        setDuration((number * sets * speed) / 60 + (sets - 1) * durationBreak)

        //we moved playsound to another effect so that when we change allowedSound  we dont reassign duration

    }, [number, sets, speed, durationBreak])

    useEffect(() => {

        const playSound = function () {
            if (!allowSound) return;
            const sound = new Audio(clickSound);
            sound.play();
        }

        playSound()
    }, [duration, allowSound])


    //the function inside useeffect has a closure that is created when the function is created
    //if we only put numbers on the dependency array, the duration and sets variables
    //will still have the values that they had during when that closure was created and there fore
    //they will have a stale closure (outdated=) this is why we also need to include duration and sets in the arrray
    useEffect(function (){
            console.log(duration, sets);
            document.title =  `Your ${number}-exercise workout`
    }, [number,duration,sets]);

    //const duration = (number * sets * speed) / 60 + (sets - 1) * durationBreak;
    const mins = Math.floor(duration);
    const seconds = (duration - mins) * 60;


    return (
        <>
            <form>
                <div>
                    <label>Type of workout</label>
                    <select value={number} onChange={(e) => setNumber(+e.target.value)}>
                        {workouts.map((workout) => (
                            <option value={workout.numExercises} key={workout.name}>
                                {workout.name} ({workout.numExercises} exercises)
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label>How many sets?</label>
                    <input
                        type='range'
                        min='1'
                        max='5'
                        value={sets}
                        onChange={(e) => setSets(e.target.value)}
                    />
                    <span>{sets}</span>
                </div>
                <div>
                    <label>How fast are you?</label>
                    <input
                        type='range'
                        min='30'
                        max='180'
                        step='30'
                        value={speed}
                        onChange={(e) => setSpeed(e.target.value)}
                    />
                    <span>{speed} sec/exercise</span>
                </div>
                <div>
                    <label>Break length</label>
                    <input
                        type='range'
                        min='1'
                        max='10'
                        value={durationBreak}
                        onChange={(e) => setDurationBreak(e.target.value)}
                    />
                    <span>{durationBreak} minutes/break</span>
                </div>
            </form>
            <section>
                <button onClick={() => {
                    setDuration(duration => duration > 1 ? Math.floor(duration) - 1 : 0)
                }}>–
                </button>
                <p>
                    {mins < 10 && '0'}
                    {mins}:{seconds < 10 && '0'}
                    {seconds}
                </p>
                <button onClick={() => {
                    setDuration(duration => Math.floor(duration) + 1)
                }}>+
                </button>
            </section>
        </>
    );
})

export default Calculator;
