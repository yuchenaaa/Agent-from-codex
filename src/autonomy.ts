import Anthropic from "@anthropic-ai/sdk";

export async function evaluateGoal(condition:string,transcript:string,client:Anthropic,model:string):Promise<{ met:boolean;reason:string }>{
    const goalMessage:Anthropic.MessageParam[] = [{"role" : "user","content":`停止条件:${condition}\n用户对话:${transcript}`}]
    const evalMessage = await client.messages.create({
        model : model,
        max_tokens : 1024,
        system : "自己的角色：目标评估器；要做的事：根据对话记录，判断停止条件是否已经满足；只能回答 MET，或者 NOT_MET: <简短原因>。格式固定，代码才能可靠地解析。",
        messages : goalMessage
    })
    const compactedNoThinkingMessage = evalMessage.content.filter((mes)=>mes.type==="text")
    const evalText = compactedNoThinkingMessage.map((text)=>text.text).join("\n").trim() || "No valid answer"
    if (evalText.startsWith("MET")){
        return {"met":true,reason:"达成"};
    } 
    const reason = evalText.replace(/^NOT_MET[:：]?\s*/, "").trim()
    return {"met":false,reason:reason}    
    }