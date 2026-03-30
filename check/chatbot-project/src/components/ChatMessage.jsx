import robotProfileImage from '../assets/robot.png'
import userProfileImage from '../assets/user.png'
import './chatMessage.css'

export function ChatMessage({message , sender}){

            return(
                <div className={sender === 'user'? 'chat-message-user':'chat-message-robot'}>
                    {sender === 'robot' && 
                        (<img src={robotProfileImage} width="50" className = "chat-messgae-profile" />)
                    }
                    <div className="chat-message-text">
                        {message}
                    </div>
                    {sender === 'user' && 
                        (<img src={userProfileImage} width="50" className = "chat-messgae-profile" />)
                    }
                </div>
            );
        }