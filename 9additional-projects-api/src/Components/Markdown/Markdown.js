import React,{useState} from 'react'
import ReactMarkdown from "react-markdown"
export default function Markdown() {
    const [markdown, setMarkdown]=useState("## Markdown Preview")
  return (
    <div>
        <h4>Markdown Component</h4>
        <hr/>
        <textarea rows="6" cols="50" value={markdown} 
        onChange={(e)=>setMarkdown(e.target.value)}></textarea>
        <article>
            <ReactMarkdown>
                {markdown}
            </ReactMarkdown>
            </article>
        </div>
  )
}
