import { useParams } from "react-router-dom";
import { irregularVerbs } from "../collections/irregularsVerbs";

export default function VerbDetail() {
  const { verbBase } = useParams();
  const verb = irregularVerbs.find((v) => v.baseForm == verbBase);
  return (
    <div className="card">
        <table className="table">
            <thead className="table-dark">
                <tr>
                    <th>Base Form</th>
                    <th>Past Simple</th>
                    <th>Past Participle</th>
                    <th>Translation</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{verb.baseForm}</td>
                    <td>{verb.pastSimple}</td>
                    <td>{verb.pastParticiple}</td>
                    <td>{verb.translation}</td>
                </tr>
            </tbody>
        </table>
    </div>
  );
}
