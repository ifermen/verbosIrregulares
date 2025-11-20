import { useNavigate } from "react-router-dom";
import { irregularVerbs } from "../collections/irregularsVerbs.js";
export default function Verb() {
    const navigate = useNavigate();
  return (
    <div className="card shadow">
        {irregularVerbs.map(irregularVerb => (
            <button key={irregularVerb.baseForm} type="button" onClick={() => navigate("/verb/" + irregularVerb.baseForm)}>{irregularVerb.translation}</button>
        ))}
    </div>
  );
}
