
import { useState } from 'react';
import AddAssignment from './AddAssignment';
import Profile from './Profile';

function Home({ tasks, onAdd, onDelete, onComplete }) {
    const [showProfile, setShowProfile] = useState(false);

    return (
        <div className="home-page">

            <div className="home-header">

                <button onClick={() => setShowProfile(!showProfile)}>
                    {showProfile ? 'Back to Calendar' : 'My Profile'}
                </button>
            </div>

            {showProfile ? (
                <Profile />
            ) : (
                <AddAssignment
                    tasks={tasks}
                    onAdd={onAdd}
                    onDelete={onDelete}
                    onComplete={onComplete}
                />
            )}

        </div>
    );
}

export default Home;
