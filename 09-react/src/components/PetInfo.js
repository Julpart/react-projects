function PetInfo({ animal, age, hasPet }) {
    console.log(hasPet)
    const text = hasPet ? `My ${animal} is ${age} years old` : 'I don\'t have an animal';

    return (
        <h1>{text}</h1>
    )
}
//134
export default PetInfo;