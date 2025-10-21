import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import Open from "../islands/Open.tsx";
import Status from "../islands/Status.tsx";
import Close from "../islands/Close.tsx";

export default define.page(async function Home(ctx) {
  if (ctx.req.method == "GET") {
    return (
      <div>
        <p>
          再読み込みをしました。
          <br />
          実際にポートが開閉していることを確認してください。
        </p>
        <br />
        <a href="/">
          戻る
        </a>
      </div>
    );
  }
  const body = await ctx.req.formData();
  const password = body.get("password");
  if (password !== Deno.env.get("PASSWORD")) {
    return (
      <div>
        <p>パスワードが違います</p>
        <a href="/">戻る</a>
      </div>
    );
  }
  return (
    <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen">
      <Head>
        <title>Minecraft Reiki</title>
      </Head>
      <Status password={password} />
      <p>実際にポートが開閉するまでラグが少しあります。(数秒程度?)</p>
      <Open password={password} />
      <Close password={password} />
    </div>
  );
});
