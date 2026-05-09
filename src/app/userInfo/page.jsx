"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
 
  TextField,
} from "@heroui/react";
// import { useRouter } from "next/navigation";
// import { redirect } from "next/navigation";



const UserInfo = () => {
  // const router = useRouter
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const newUsers = Object.fromEntries(formData);
        console.log(newUsers)

        //ToDo : send new user data to the server
      const req = await fetch("http://localhost:8000/users",{
        method: "POST",
        headers: {
          "Content-Type" : "application/json"
        },
        body : JSON.stringify(newUsers)
      });
      const res = await req.json();
      console.log("created user",res);
      if(res.success){
        alert("User created successfully");
        // redirect("/users");
        // useRouter.push("/users");
        window.location.href = "/users";
      }
    }

    return (
        <div className='mx-auto'>
             <Form className="w-full max-w-96" onSubmit={onSubmit}>
      <Fieldset>
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <FieldGroup>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
            Save changes
          </Button>
          <Button type="reset" variant="secondary">
            Cancel
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
        </div>
    );
};

export default UserInfo;