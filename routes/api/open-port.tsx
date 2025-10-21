import { define } from "../../utils.ts";

export const handler = define.handlers({
  async POST(ctx) {
    const req = await ctx.req.json();
    if (req.password !== Deno.env.get("PASSWORD")) {
      return new Response(
        "パスワードが違います",
        { status: 403 },
      );
    } else {
      const API_KEY = Deno.env.get("NET_API_KET");
      const SERVER_ID = Deno.env.get("SERVER_ID");
      console.log(API_KEY);
      const res = await fetch(
        `https://localtonet.com/api/StartTunnel/${SERVER_ID}`,
        {
          headers: {
            Authorization: `Bearer ${API_KEY}`,
          },
        },
      );
      if (res.ok) {
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        });
      } else {
        return new Response(JSON.stringify({ ok: false }), {
          status: 500,
          headers: {
            "Content-Type": "application/json",
          },
        });
      }
    }
  },
});
