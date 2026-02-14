import { useState } from "react"

const styles = {
    commentBox : {
        display: 'flex',
        flexDirection: 'column',
        
    },
    subComment : {
        marginLeft : 10,
        padding : 10,
    },
    reply : {
        color : 'blue',
        cursor : 'pointer',
        fontSize : 11
    }
}

const Comment = (props) => {

    const [showInput, setShowInput] = useState(false);
    const [message, setMessage] = useState('')

    const handleAddReply = (event) => {
        event.stopPropagation();
        props.handleInsertData(props.data.id, message);
        setShowInput(false);
    }

    return (
        <div>
            <div style={styles.commentBox}>
                <span>{props.data.message}</span>
                {!showInput && <span style={styles.reply} onClick={ () => setShowInput(true)}>Add a reply</span>}
                {showInput && <span>
                    <input type="text" onChange={(event) => setMessage(event.target.value)}/>
                    <button onClick={handleAddReply}>Submit</button>
                </span>}
            </div>
            <div style={styles.subComment}>
                {props.data.reply.map( (comment) => {
                    return <span key={comment.id} ><Comment data={comment} handleInsertData={props.handleInsertData}/></span>
                })}
            </div>
        </div>
    )
}

export default Comment