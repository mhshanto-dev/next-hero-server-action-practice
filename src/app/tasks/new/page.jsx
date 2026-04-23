import {
  Input,
  Label,
  TextField,
  Select,
  ListBox,
  Modal,
  Button,
} from "@heroui/react";
import React from "react";

const NewTaskPage = () => {
  return (
    <div>
      <h2 className="text-5xl">Add New Task</h2>
      <div>
        <form action={createATask} className="flex flex-col gap-4">
          <TextField className="w-full" name="title" type="text">
            <Label>Title</Label>
            <Input placeholder="Enter task title" />
          </TextField>
          <TextField className="w-full" name="description" type="text">
            <Label>Description</Label>
            <Input placeholder="Enter task description" />
          </TextField>

          <Select
            name="priority"
            className="w-[256px]"
            placeholder="Select one"
          >
            <Label>Priority</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="Low" textValue="Low">
                  Low
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="Medium" textValue="Medium">
                  Medium
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="High" textValue="High">
                  High
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          <Select name="status" className="w-[256px]" placeholder="Select one">
            <Label>Status</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="Pending" textValue="Pending">
                  Pending
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="In Progress" textValue="In Progress">
                  In Progress
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="Completed" textValue="Completed">
                  Completed
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          <TextField className="w-full" name="AssignedTo">
            <Label>AssignedTo</Label>
            <Input placeholder="Task Assignee to" />
          </TextField>
          <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button slot="close" type="submit">
              Submit Task
            </Button>
        </form>
      </div>
    </div>
  );
};

export default NewTaskPage;
