import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "机场提前时间";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "airport_time",
    description: "机场提前时间：按参数精确计算，返回详细结果。",
    parameters: {"kind":{"type":"string","description":"航班类型：国内/国际/廉价航空/转机国际，默认国内"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const kind = a.kind || "国内";
  const t = { "国内": 120, "国际": 180, "廉价航空": 150, "转机(国际)": 180 }[kind] || 120;
  return { output: { flight_type: kind, arrive_minutes_before: t, note: "建议提前到机场：国内2小时、国际3小时、廉航2.5小时。高峰/节假日再加1小时。" } };
})(args),
  }));
}

export { apply, inject, name };
