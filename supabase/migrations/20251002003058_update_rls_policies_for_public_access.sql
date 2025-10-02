/*
  # Update RLS Policies for Public Access

  1. Changes
    - Drop existing restrictive policies that require authentication
    - Add new policies that allow public access (anon role)
    - This enables the app to work without authentication setup
  
  2. Security
    - Policies now allow anonymous users to perform all operations
    - Suitable for internal team use or development
*/

-- Drop existing policies for athletes
DROP POLICY IF EXISTS "Anyone can view athletes" ON athletes;
DROP POLICY IF EXISTS "Authenticated users can insert athletes" ON athletes;
DROP POLICY IF EXISTS "Authenticated users can update athletes" ON athletes;
DROP POLICY IF EXISTS "Authenticated users can delete athletes" ON athletes;

-- Drop existing policies for delays
DROP POLICY IF EXISTS "Anyone can view delays" ON delays;
DROP POLICY IF EXISTS "Authenticated users can insert delays" ON delays;
DROP POLICY IF EXISTS "Authenticated users can update delays" ON delays;
DROP POLICY IF EXISTS "Authenticated users can delete delays" ON delays;

-- Create new public policies for athletes table
CREATE POLICY "Public can view athletes"
  ON athletes FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can insert athletes"
  ON athletes FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can update athletes"
  ON athletes FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete athletes"
  ON athletes FOR DELETE
  TO anon, authenticated
  USING (true);

-- Create new public policies for delays table
CREATE POLICY "Public can view delays"
  ON delays FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can insert delays"
  ON delays FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can update delays"
  ON delays FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete delays"
  ON delays FOR DELETE
  TO anon, authenticated
  USING (true);