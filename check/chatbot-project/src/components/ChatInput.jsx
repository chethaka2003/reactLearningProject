import { Chatbot } from 'supersimpledev'
import { useState } from 'react'
import './ChatInput.css'


export function ChatInput({chatMessages,setChatMessage}){

            

            const [inputText,setinputText] = useState('');
            const[isLoading,setIsLoading] = useState(true);
            
            function saveInputText(event){
                setinputText(event.target.value)
            }

            function checkEvent(event){
                if(event.key == 'Enter'){
                    sendMessage()
                }
                else if(event.key == 'Escape'){
                    setinputText('')
                }
            }

            async function sendMessage(){

                

                if(isLoading&& !inputText==''){

                
                    const newChatMessges =  [...chatMessages,{
                        message:inputText,
                        sender:'user',
                        id:crypto.randomUUID()
                    }]
                    

                    setChatMessage(newChatMessges);
                    setinputText('')

                    setChatMessage([...newChatMessges,{
                        message:"Loading",
                        sender:'robot',
                        id:crypto.randomUUID()
                    }])
                    
                    setIsLoading(false)
                    const response = await Chatbot.getResponseAsync(inputText)

                    

                    setChatMessage([...newChatMessges,{
                        message:response,
                        sender:'robot',
                        id:crypto.randomUUID()
                    }])

                    setIsLoading(true)
                }

                else if(inputText == ''){
                    alert("Hariyata balala input eka gahapn httige pto")
                }
                else{
                    alert("wait until massage send")
                }    

                
            }

            

            return(
                <div className = "chat-input-container">
                    <input 
                        placeholder="Hi how can i help you" 
                        size="30"
                        onChange={saveInputText}
                        value={inputText}
                        onKeyDown={checkEvent} 
                        className="chat-input"
                    />
                    <button
                        onClick = {sendMessage}
                        className = "send-button"
                        >Send
                    </button>
                </div>
            );
        }

