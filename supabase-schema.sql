-- Create the daily_tasks_and_notes table
CREATE TABLE IF NOT EXISTS daily_tasks_and_notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  text TEXT NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('task', 'note', 'reminder')),
  completed BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID NOT NULL
);

-- Create an index on user_id for better query performance
CREATE INDEX IF NOT EXISTS idx_daily_tasks_user_id ON daily_tasks_and_notes(user_id);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_daily_tasks_created_at ON daily_tasks_and_notes(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE daily_tasks_and_notes ENABLE ROW LEVEL SECURITY;

-- Create RLS policy to allow users to only access their own data
CREATE POLICY "Users can only access their own tasks" ON daily_tasks_and_notes
  FOR ALL USING (auth.uid() = user_id);

-- Enable real-time subscriptions for the table
ALTER PUBLICATION supabase_realtime ADD TABLE daily_tasks_and_notes;
