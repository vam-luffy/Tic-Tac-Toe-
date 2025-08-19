import { useState, memo } from "react";
import PropTypes from 'prop-types';

const Player = memo(function Player({ name, symbol, isActive, onChangeName }) {
    const [names,setNames] = useState(name);
    const [isEditing,setIsEditing] = useState(false);

    function handleEdit(){
        setIsEditing(Editing => !Editing);
        if(isEditing){
            onChangeName(symbol,names);
        }
    }

    function handleUpdate(event){
        setNames(event.target.value);
    }
    let playerContent= <span className="player-name"> {names}</span>
    if(isEditing){
        playerContent= <input type="text" required value={names} onChange={handleUpdate} />
    }
    return (
        <div>
            <li className={isActive ? 'active' : undefined}>
                <span className="player">
                    {playerContent}
                    <span className="player-symbol">{symbol}</span>
                </span>
                <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
          </li>
          
        </div>
    );
});

Player.propTypes = {
    name: PropTypes.string.isRequired,
    symbol: PropTypes.string.isRequired,
    isActive: PropTypes.bool.isRequired,
    onChangeName: PropTypes.func.isRequired
};

export default Player;