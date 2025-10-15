import { HumanMessage } from "@langchain/core/messages";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import fs from "fs";
import { llm } from "../services/llm.js";

const rawData = fs.readFileSync(new URL ('../Data/seed.txt',import.meta.url),'utf-8');

const splitter = new RecursiveCharacterTextSplitter({chunkSize:300,chunkOverlap:50})
const docs = await splitter.createDocuments([rawData]);

export async function handleHealthQuery(question){
  const context = docs.map(d=>d.pageContent).join("\n");
  const prompt = `
  Instructions:
  - Always answer using the context below.
  - If the user question is **not related to the health, medial advice, diet, lifestyle,diseases,symptoms or health products**, replay exactly:
  "I can answer only Health related queries."
  - Never make up the answers outside the context.
  - keep your response clear and concise.

  context:${context}

  Question:${question}
  `;

  try {
    const response = await llm.invoke([new HumanMessage(prompt)]);
    return response.content;
  } catch (error) {
    console.error("Error in handleHealthQuery:", error);
    throw error; // Re-throw to be handled by the controller
  }
}