import React, { useState } from 'react'
import Layout from '../Component/Layout'
import { Link, router, usePage } from '@inertiajs/react'
import { toast } from 'react-toastify'

const Create = () => {
  const { success } = usePage().props;
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const store = () => {

    if (name === "" && desc === "") {
      toast.error("Enter Name or Description");
    }

    router.post("/task", { name, desc }, {
      onSuccess: () => {
        setName('');
        setDesc('');
        router.reload();
      },
    })
  }

  if (success) {
    toast.success(success)
  }

  return (
    <Layout>
      <Link href={"/task"} className='btn btn-success mb-4'> Back </Link>
      <div>
        <input type="text" name='name' placeholder='Enter Name' className='btn btn-block bg-secondary mb-3' value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" name='description' placeholder='Enter Description' className='btn btn-block bg-secondary mb-4' value={desc} onChange={(e) => setDesc(e.target.value)} />
      </div>
      <button className='btn btn-success w-100' onClick={store}> Create</button>
    </Layout>
  )
}

export default Create