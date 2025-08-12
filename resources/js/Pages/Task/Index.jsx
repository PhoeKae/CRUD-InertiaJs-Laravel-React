import { Link, router, usePage } from '@inertiajs/react'
import React from 'react'
import Layout from '../Component/Layout'
import { toast } from 'react-toastify'


const Index = () => {
  const { errors, data } = usePage().props;

  const destroy = (id) => {
    if (confirm("Are you sure you want to delete this task?")) {
      router.delete(`/task/${id}`, {
        onSuccess: () => {
          toast.success("Task deleted successfully");
          router.reload();
        }
      });
    }
  };

  return (
    <Layout>
      <Link href={"/task/create"} className='btn btn-success mb-4'>+ Create</Link>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th className='text-center'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.name}</td>
              <td>{d.description}</td>
              <td className='text-center'>
                <Link as='button' href={`/task/${d.id}/edit`} className="btn btn-secondary">Edit</Link>
                <button onClick={() => destroy(d.id)} className="btn btn-danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  )
}

export default Index