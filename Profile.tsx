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
      <p>Name: {data.name}</p>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
    </div>
  );
}

export default Profile;
