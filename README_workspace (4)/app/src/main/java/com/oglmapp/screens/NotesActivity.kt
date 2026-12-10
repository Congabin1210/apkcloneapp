package com.oglmapp.screens

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import android.widget.Button
import android.widget.EditText
import android.widget.TextView
import com.oglmapp.R

class NotesActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_notes)

        val titleInput = findViewById<EditText>(R.id.title_input)
        val contentInput = findViewById<EditText>(R.id.content_input)
        val saveButton = findViewById<Button>(R.id.save_button)
        
        saveButton.setOnClickListener {
            val title = titleInput.text.toString()
            val content = contentInput.text.toString()
            
            // Save note logic here
            if (title.isNotEmpty() && content.isNotEmpty()) {
                // Save to database or local storage
                // Show success message
            }
        }
    }
}