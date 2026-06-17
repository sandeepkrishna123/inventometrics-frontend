import { useEffect, useState } from "react";

import {
  getMyActions,
  startAction,
  completeAction,
} from "../services/actionService";

function MyActions() {
  const [actions, setActions] =
    useState([]);

  const loadActions = async () => {
    try {
      const data =
        await getMyActions();

      setActions(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadActions();
  }, []);

  const handleStart = async (
    actionId
  ) => {
    await startAction(actionId);

    loadActions();
  };

  const handleComplete = async (
    actionId
  ) => {
    await completeAction(
      actionId
    );

    loadActions();
  };

  return (
    <div>
      <h2>My Actions</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Title</th>

            <th>Status</th>

            <th>Assigned To</th>

            <th>Due Date</th>

            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {actions.map(
            (action) => (
              <tr key={action.id}>
                <td>
                  {action.title}
                </td>

                <td>
                  {action.status}
                </td>

                <td>
                  {action.assignedTo}
                </td>

                <td>
                  {action.dueDate}
                </td>

                <td>
                  {action.status ===
                    "OPEN" && (
                    <button
                      onClick={() =>
                        handleStart(
                          action.id
                        )
                      }
                    >
                      Start
                    </button>
                  )}

                  {action.status ===
                    "IN_PROGRESS" && (
                    <button
                      onClick={() =>
                        handleComplete(
                          action.id
                        )
                      }
                    >
                      Complete
                    </button>
                  )}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyActions;