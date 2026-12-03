import { useState } from "react";
import generateRandomNumber from "../utils/generateRandomNumber";

function RandomNumber({maxNumber}) {
    const [randomNum, setRandomNum] = useState(generateRandomNumber(maxNumber));

    const changeRandomNum = () => {
        setRandomNum(generateRandomNumber(maxNumber));
    }

    return (
        <div>
            <h1>{randomNum}</h1>
            <button onClick={changeRandomNum}>Generate new number</button>
        </div>
    )
}

export default RandomNumber;
//134