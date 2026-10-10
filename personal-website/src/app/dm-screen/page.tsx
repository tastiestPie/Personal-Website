import Player_List from '../components/DMScreen/aetherveil_playerList.js';

export default function DMSCreen(){
    return(
        <div>
        <h1>This is the page for the DM Screen.</h1>

            {Player_List.map((item) => (
                <p key={Player_List.irlName}>{Player_List.dndName}</p>
            ))}
        </div>
    );
}