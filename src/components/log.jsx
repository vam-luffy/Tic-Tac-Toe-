import { memo } from 'react';
import PropTypes from 'prop-types';

const Log = memo(function Log({ turns }) {
    if (turns.length === 0) {
        return (
            <div id="log">
                <p>No moves yet. Game starts with X!</p>
            </div>
        );
    }

    return (
        <ol id="log">
            {turns.map((turn, index) => (
                <li 
                    key={`${turn.square.row}-${turn.square.col}`}
                    className={index === 0 ? 'highlighted' : ''}
                >
                    <strong>{turn.player}</strong> played at row {turn.square.row + 1}, column {turn.square.col + 1}
                </li>
            ))}
        </ol>
    );
});

Log.propTypes = {
    turns: PropTypes.arrayOf(
        PropTypes.shape({
            player: PropTypes.string.isRequired,
            square: PropTypes.shape({
                row: PropTypes.number.isRequired,
                col: PropTypes.number.isRequired
            }).isRequired
        })
    ).isRequired
};

export default Log;