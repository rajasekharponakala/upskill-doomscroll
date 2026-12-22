package dev.upskill.scroll;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;
import static org.robolectric.Shadows.shadowOf;

import android.app.Application;
import android.content.Intent;
import android.net.Uri;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;

import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;

import java.util.Map;

/**
 * Tests the native shell. Robolectric's WebView is a stub that renders nothing, so what the
 * screens look like is checked in a real browser engine instead.
 */
@RunWith(RobolectricTestRunner.class)
public class MainActivityTest {
    private MainActivity activity;
    private WebView web;

    @Before
    public void launch() {
        activity = Robolectric.buildActivity(MainActivity.class).setup().get();
        web = (WebView) ((ViewGroup) ((ViewGroup) activity.findViewById(android.R.id.content))
                .getChildAt(0)).getChildAt(0);
    }

    @Test
    public void loadsTheBundledAppWithStorageEnabled() {
        assertEquals("file:///android_asset/index.html", shadowOf(web).getLastLoadedUrl());
        assertTrue(web.getSettings().getJavaScriptEnabled());
        assertTrue(web.getSettings().getDomStorageEnabled());
        assertFalse(web.getSettings().getMediaPlaybackRequiresUserGesture()); // voiceover
        assertEquals(View.VISIBLE, web.getVisibility());
    }

    @Test
    public void bundlesTheWebFiles() throws Exception {
        for (String name : new String[] {"index.html", "js/app.js", "js/player.js", "js/data/steps.js", "js/data/voice.js", "css/app.css"}) {
            activity.getAssets().open(name).close();
        }
    }

    @Test
    public void opensHttpsLinksInTheBrowser() {
        follow("https://roadmap.sh/docker");
        Intent sent = shadowOf((Application) RuntimeEnvironment.getApplication()).getNextStartedActivity();
        assertNotNull(sent);
        assertEquals(Intent.ACTION_VIEW, sent.getAction());
        assertEquals("https://roadmap.sh/docker", sent.getDataString());
    }

    @Test
    public void ignoresOtherSchemes() {
        follow("intent://anything");
        follow("file:///etc/hosts");
        assertNull(shadowOf((Application) RuntimeEnvironment.getApplication()).getNextStartedActivity());
    }

    @Test
    public void backAsksThePageFirst() {
        activity.onBackPressed();
        assertEquals("window.goBack ? window.goBack() : false", shadowOf(web).getLastEvaluatedJavascript());
    }

    private void follow(String url) {
        shadowOf(web).getWebViewClient().shouldOverrideUrlLoading(web, new WebResourceRequest() {
            public Uri getUrl() { return Uri.parse(url); }
            public boolean isForMainFrame() { return true; }
            public boolean isRedirect() { return false; }
            public boolean hasGesture() { return true; }
            public String getMethod() { return "GET"; }
            public Map<String, String> getRequestHeaders() { return Map.of(); }
        });
    }
}
