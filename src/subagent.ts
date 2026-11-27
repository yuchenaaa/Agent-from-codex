import Anthropic from "@anthropic-ai/sdk";
import { toolDefinitions,executeTool } from "./tools.js";



export async function runSubAgent(task:string,client:Anthropic,model:string):Promise<string>{
    const messages:Anthropic.MessageParam[] = [{"role":"user","content":task}]
    const readOnly = ["read_file","list_files","grep_search"]
    const subAgentTools : Anthropic.Tool[] = toolDefinitions.filter((t)=>readOnly.includes(t.name))
    while (true){
        const reply = await client.messages.create({
        model : model,
        max_tokens : 10000,
        system : "你是只读的子agent，工作之后返回简洁总结，并确保他人能根据自己的总结进行后续工作。",
        messages : messages,
        tools : subAgentTools
    })
        const toolUses:Anthropic.ToolUseBlock[] = []
        for (const block of reply.content){
            if(block.type === "tool_use"){
                toolUses.push(block)
            }
        }
        messages.push({"role":"assistant","content":reply.content})
        if (toolUses.length === 0){
            return reply.content.filter((t)=>t.type === "text").map((text)=>text.text).join("\n")
        }
        const toolResults:Anthropic.ToolResultBlockParam[] = []
        for (const toolUse of toolUses){
            const toolResult = await executeTool(toolUse.name,toolUse.input as Record<string,any>)
            toolResults.push({
                "type" : "tool_result",
                "tool_use_id" : toolUse.id,
                "content" : toolResult
            })
        }
        messages.push({"role":"user","content":toolResults})
    }
     
}