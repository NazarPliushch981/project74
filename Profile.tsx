import { useQuery } from "@tanstack/react-query";

function Profile() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );
      if (!res.ok) throw new Error("Error");
      return res.json();
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div>
      <h2>Student profile</h2>
      <p>Name: Nazar Pliushch</p>
      <p>Email: 123123@gmail.com</p>
      <p>Phone: +3801813813</p>
    </div>
  );
}

export default Profile;
