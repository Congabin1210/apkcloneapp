package com.oglmapp.screens

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import android.widget.Button
import android.widget.TextView
import com.oglmapp.R

class DashboardActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_dashboard)

        // Setup UI elements
        val welcomeText = findViewById<TextView>(R.id.welcome_text)
        val cardsCount = findViewById<TextView>(R.id.cards_count)
        val progressButton = findViewById<Button>(R.id.progress_button)
        
        // Set sample data
        welcomeText.text = "Chào mừng bạn trở lại!"
        cardsCount.text = "Tổng flashcard: 124"
        
        // Setup button click listeners
        progressButton.setOnClickListener {
            // Navigate to progress screen
        }
    }
}