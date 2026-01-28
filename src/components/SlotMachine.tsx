interface SlotMachineProps {
    s1: string;
    s2: string;
    s3: string;
}

export default function SlotMachine({s1, s2, s3}: SlotMachineProps) {
   

    // Logik för slotmachine
    

    return (
        <div className="machine">
          <p>{s1} {s2} {s3}</p>
          <p> { s1 === s2 && s2 === s3 ? "Winner" : "Loser" }</p>
        </div>
    )

}

