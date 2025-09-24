import { auth, currentUser } from "@clerk/nextjs/server";

export default async function Page() {
  const { isAuthenticated } = await auth();

  if (!isAuthenticated) {
    return <div>Sign in to view this Page</div>;
  }

  const user = await currentUser();
  console.log(user);

  return (
    <div>
      <h1>welcom Home!</h1>
      <p>hello 방가방가</p>
      <p>반갑습니다, {user?.username}</p>
    </div>
  );
}
