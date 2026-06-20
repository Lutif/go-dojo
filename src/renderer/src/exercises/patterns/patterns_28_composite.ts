import { Exercise } from '../../types'

const exercise: Exercise = {
  id: 'patterns_28_composite',
  title: 'Composite Pattern',
  category: 'Patterns',
  subcategory: 'Structural',
  difficulty: 'intermediate',
  order: 28,
  description: `The composite pattern composes objects into tree structures to represent part-whole hierarchies. It lets clients treat individual objects and compositions of objects uniformly.

\`\`\`go
type Component interface {
    Operation() int
    Add(Component)
}

type Leaf struct {
    value int
}

func (l *Leaf) Operation() int {
    return l.value
}

type Composite struct {
    children []Component
}

func (c *Composite) Add(component Component) {
    c.children = append(c.children, component)
}
\`\`\`

Your task: implement a file system tree:

1. Define a \`FileSystemItem\` interface with:
   - \`Size() int\` - returns size in bytes
   - \`Add(item FileSystemItem) error\` - adds a child item
   - \`Name() string\` - returns the name
2. Implement \`File\` struct with name and size fields:
   - \`Size()\` returns the file's size
   - \`Add()\` returns an error ("Cannot add to file")
3. Implement \`Directory\` struct with name and children fields:
   - \`Size()\` returns the sum of all children's sizes (recursively)
   - \`Add()\` adds items to children slice
4. Both must implement FileSystemItem interface`,
  code: `package main

import "fmt"

// TODO: Define FileSystemItem interface with Size(), Add(), and Name() methods

// TODO: Implement File struct with name and size fields

// TODO: Implement File.Size() - returns file size

// TODO: Implement File.Add() - returns error

// TODO: Implement File.Name() - returns name

// TODO: Implement Directory struct with name and children fields

// TODO: Implement Directory.Size() - returns sum of all children sizes

// TODO: Implement Directory.Add() - adds item to children

// TODO: Implement Directory.Name() - returns name

func PrintTree(item FileSystemItem, indent string) {
	fmt.Printf("%s%s (%d bytes)\\n", indent, item.Name(), item.Size())

	if dir, ok := item.(*Directory); ok {
		for _, child := range dir.children {
			PrintTree(child, indent+"  ")
		}
	}
}

func main() {
	root := &Directory{name: "root"}

	file1 := &File{name: "file1.txt", size: 100}
	file2 := &File{name: "file2.txt", size: 200}

	subdir := &Directory{name: "subdir"}
	file3 := &File{name: "file3.txt", size: 150}

	root.Add(file1)
	root.Add(file2)
	root.Add(subdir)
	subdir.Add(file3)

	PrintTree(root, "")
}`,
  testCode: `package main

import "testing"

func TestFileSize(t *testing.T) {
	file := &File{name: "test.txt", size: 100}
	if file.Size() != 100 {
		t.Errorf("Expected 100, got %d", file.Size())
	}
}

func TestFileName(t *testing.T) {
	file := &File{name: "test.txt", size: 100}
	if file.Name() != "test.txt" {
		t.Errorf("Expected 'test.txt', got %q", file.Name())
	}
}

func TestFileCannotAddChildren(t *testing.T) {
	file := &File{name: "test.txt", size: 100}
	child := &File{name: "child.txt", size: 50}

	err := file.Add(child)
	if err == nil {
		t.Errorf("Expected error when adding to file")
	}
}

func TestDirectorySize(t *testing.T) {
	dir := &Directory{name: "root"}
	file1 := &File{name: "file1.txt", size: 100}
	file2 := &File{name: "file2.txt", size: 200}

	dir.Add(file1)
	dir.Add(file2)

	if dir.Size() != 300 {
		t.Errorf("Expected 300, got %d", dir.Size())
	}
}

func TestNestedDirectories(t *testing.T) {
	root := &Directory{name: "root"}
	subdir := &Directory{name: "subdir"}

	file1 := &File{name: "file1.txt", size: 100}
	file2 := &File{name: "file2.txt", size: 200}
	file3 := &File{name: "file3.txt", size: 150}

	root.Add(file1)
	root.Add(subdir)
	subdir.Add(file2)
	subdir.Add(file3)

	if root.Size() != 450 {
		t.Errorf("Expected 450, got %d", root.Size())
	}
	if subdir.Size() != 350 {
		t.Errorf("Expected 350, got %d", subdir.Size())
	}
}

func TestDirectoryInterface(t *testing.T) {
	dir := &Directory{name: "test"}
	if dir.Name() != "test" {
		t.Errorf("Expected 'test', got %q", dir.Name())
	}

	file := &File{name: "file.txt", size: 100}
	err := dir.Add(file)
	if err != nil {
		t.Errorf("Expected no error adding file to directory, got %v", err)
	}
}`,
  solution: `package main

import "fmt"

type FileSystemItem interface {
	Size() int
	Add(item FileSystemItem) error
	Name() string
}

type File struct {
	name string
	size int
}

func (f *File) Size() int {
	return f.size
}

func (f *File) Add(item FileSystemItem) error {
	return fmt.Errorf("cannot add to file")
}

func (f *File) Name() string {
	return f.name
}

type Directory struct {
	name     string
	children []FileSystemItem
}

func (d *Directory) Size() int {
	total := 0
	for _, child := range d.children {
		total += child.Size()
	}
	return total
}

func (d *Directory) Add(item FileSystemItem) error {
	d.children = append(d.children, item)
	return nil
}

func (d *Directory) Name() string {
	return d.name
}

func PrintTree(item FileSystemItem, indent string) {
	fmt.Printf("%s%s (%d bytes)\\n", indent, item.Name(), item.Size())

	if dir, ok := item.(*Directory); ok {
		for _, child := range dir.children {
			PrintTree(child, indent+"  ")
		}
	}
}

func main() {
	root := &Directory{name: "root"}

	file1 := &File{name: "file1.txt", size: 100}
	file2 := &File{name: "file2.txt", size: 200}

	subdir := &Directory{name: "subdir"}
	file3 := &File{name: "file3.txt", size: 150}

	root.Add(file1)
	root.Add(file2)
	root.Add(subdir)
	subdir.Add(file3)

	PrintTree(root, "")
}`,
  hints: [
    'The FileSystemItem interface defines a contract that both File and Directory must implement.',
    'File.Size() returns its own size; Directory.Size() recursively sums all children.',
    'Directory can contain other Directories or Files; File cannot contain anything.',
    'Using type assertion (dir, ok := item.(*Directory)) lets you access Directory-specific fields like children.',
  ],
}

export default exercise
