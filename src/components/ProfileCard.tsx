export interface ProfileCardProps {
    name: string;
    img: string;
    skills: string;
    city: string;
    born: number;
}

export default function ProfileCard({name, img, skills, city, born}: ProfileCardProps) {

    return (
        <article>
            <h2> Name:{name}</h2>
            <img src={img} alt={name} />
            <p>Skills: {skills} </p>
            <p>City {city}</p>
            <p>Age {born}</p>
        </article>
    )
}