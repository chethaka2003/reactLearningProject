import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import './App.css'

function App(){

            const [chatMessages, setChatMessage] = useState([{
                message:'hello chatbot',
                sender:'user',
                id:'id1'
            }, {
                message:'Hello! How can I help you?',
                sender:'robot',
                id:'id2'
            }, {
                message:'Today ?',
                sender:'user',
                id:'id3'
            }, {
                message:'Ubata wadak nane hutto eka',
                sender:'robot',
                id:'id4'
            }])

            // const [chatMessages, setChatMessage] = array;
            // const chatMessages = array[0]
            // const setChatMessage = array[1]



            return(
                <div className="app-container">
                    
                    <ChatMessages
                        chatMessages={chatMessages}
                     />   
                    <ChatInput
                        chatMessages={chatMessages}
                        setChatMessage={setChatMessage}
                    /> 
                    
                </div>
            );
        }

export default App
