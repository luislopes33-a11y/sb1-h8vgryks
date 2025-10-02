/*
  # Create Athletes and Delays Tracking System

  1. New Tables
    - `athletes`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `number` (integer, unique)
      - `team` (text)
      - `created_at` (timestamptz)
    
    - `delays`
      - `id` (uuid, primary key)
      - `athlete_id` (uuid, foreign key to athletes)
      - `delay_minutes` (integer, not null)
      - `date` (date, not null)
      - `reason` (text)
      - `created_at` (timestamptz)
  
  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage athletes
    - Add policies for authenticated users to register and view delays
*/

-- Create athletes table
CREATE TABLE IF NOT EXISTS athletes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  number integer UNIQUE,
  team text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create delays table
CREATE TABLE IF NOT EXISTS delays (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  athlete_id uuid NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
  delay_minutes integer NOT NULL,
  date date NOT NULL DEFAULT CURRENT_DATE,
  reason text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE athletes ENABLE ROW LEVEL SECURITY;
ALTER TABLE delays ENABLE ROW LEVEL SECURITY;

-- Policies for athletes table
CREATE POLICY "Anyone can view athletes"
  ON athletes FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert athletes"
  ON athletes FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update athletes"
  ON athletes FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete athletes"
  ON athletes FOR DELETE
  TO authenticated
  USING (true);

-- Policies for delays table
CREATE POLICY "Anyone can view delays"
  ON delays FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert delays"
  ON delays FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update delays"
  ON delays FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete delays"
  ON delays FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_delays_athlete_id ON delays(athlete_id);
CREATE INDEX IF NOT EXISTS idx_delays_date ON delays(date);