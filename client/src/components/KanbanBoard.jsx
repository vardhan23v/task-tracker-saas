import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

const COLUMNS = ['Pending', 'In Progress', 'Completed'];

const KanbanBoard = ({ tasks, onEdit, refreshTasks, onDragEnd }) => {
  // Group tasks by status
  const tasksByStatus = {
    'Pending': tasks.filter(t => t.status === 'Pending'),
    'In Progress': tasks.filter(t => t.status === 'In Progress'),
    'Completed': tasks.filter(t => t.status === 'Completed'),
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex flex-col md:flex-row gap-6 items-start h-full pb-4 overflow-x-auto">
        {COLUMNS.map(columnId => (
          <div key={columnId} className="flex-1 min-w-[320px] w-full glass-panel p-4 flex flex-col h-full bg-slate-900/40">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-semibold text-white flex items-center gap-2">
                {columnId}
                <span className="text-xs bg-slate-800/80 text-slate-400 px-2 py-0.5 rounded-full">
                  {tasksByStatus[columnId].length}
                </span>
              </h3>
            </div>
            
            <Droppable droppableId={columnId}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`flex-1 min-h-[500px] transition-colors rounded-xl p-2 ${
                    snapshot.isDraggingOver ? 'bg-slate-800/40' : ''
                  }`}
                >
                  <div className="space-y-4">
                    {tasksByStatus[columnId].map((task, index) => (
                      <Draggable key={task._id} draggableId={task._id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              ...provided.draggableProps.style,
                              opacity: snapshot.isDragging ? 0.8 : 1,
                            }}
                          >
                            <TaskCard 
                              task={task} 
                              onEdit={() => onEdit(task)} 
                              refreshTasks={refreshTasks} 
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                  
                  {tasksByStatus[columnId].length === 0 && !snapshot.isDraggingOver && (
                    <div className="h-32 flex items-center justify-center border-2 border-dashed border-slate-700/50 rounded-xl mt-4">
                      <p className="text-slate-500 text-sm">Drop tasks here</p>
                    </div>
                  )}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
