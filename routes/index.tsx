import { Head } from "fresh/runtime";
import { define } from "../utils.ts";

export default define.page(function Home(ctx) {
  return (
    <div class="px-4 py-8 mx-auto fresh-gradient min-h-screen">
      <Head>
        <title>Minecraft Reiki</title>
      </Head>
      <div className={"flex place-content-center"}>
        <form method="POST" action="/admin">
          <label for="password">パスワード:</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className={"bg-white rounded-sm"}
          />
          <br />
          <button type="submit">送信</button>
        </form>
      </div>
    </div>
  );
});
