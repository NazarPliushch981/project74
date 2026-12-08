import {
useQuery,
useMutation,
useQueryClient,
} from "@tanstack/react-query";

type Task = {
id: number;
title: string;
completed: boolean;
};

function Tasks() {
const queryClient = useQueryClient();

const { data, isLoading, isError } = useQuery<Task[]>({
queryKey: ["tasks"],
queryFn: async () => {
const res = await fetch(
"https://jsonplaceholder.typicode.com/todos?userId=1"
);
if (!res.ok) throw new Error("Error");
return res.json();
},
});

const mutation = useMutation({
mutationFn: async (task: Task) => {
const res = await fetch(
https://jsonplaceholder.typicode.com/todos/${task.id},
{
method: "PATCH",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
completed: !task.completed,
}),
}
);
if (!res.ok) throw new Error("Error");
return res.json();
},

onSuccess: (updatedTask: Task) => {
  queryClient.setQueryData<Task[]>(["tasks"], (old) =>
    old?.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    )
  );
},
});

if (isLoading) return <p>Loading...</p>;
if (isError) return <p>Error</p>;

return (
<div>
<h2>Student tasks</h2>

  {data?.map((task) => (
    <div className="task" key={task.id}>
      <p>{task.title}</p>

      <p>{task.completed ? "Done" : "Not done"}</p>

      <button
        disabled={mutation.isPending}
        onClick={() => mutation.mutate(task)}
      >
        Change status
      </button>
    </div>
  ))}

  {mutation.isError && <p>Error changing status</p>}
</div>
);
}

export default Tasks;
